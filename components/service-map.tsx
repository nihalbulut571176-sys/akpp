"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LocateFixed, MapPinned, Route } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";
import { formatDistance, getNearestService } from "@/lib/maps";
import type { Coordinates, Service } from "@/types/service";

type YMapInstance = {
  geoObjects: { add: (placemark: unknown) => void; removeAll?: () => void };
  destroy?: () => void;
  setCenter: (center: number[], zoom?: number) => void;
};

type YRoute = {
  model?: {
    events?: {
      add: (eventName: string, callback: () => void) => void;
    };
  };
  getActiveRoute?: () => {
    properties?: {
      get: (key: string) => unknown;
    };
  };
};

declare global {
  interface Window {
    ymaps?: {
      ready: (callback: () => void) => void;
      Map: new (
        element: HTMLElement,
        state: { center: number[]; zoom: number; controls?: string[] }
      ) => YMapInstance;
      Placemark: new (
        geometry: number[],
        properties: Record<string, unknown>,
        options?: Record<string, unknown>
      ) => unknown;
      multiRouter?: {
        MultiRoute: new (
          model: { referencePoints: number[][]; params?: Record<string, unknown> },
          options?: Record<string, unknown>
        ) => YRoute;
      };
    };
  }
}

type ServiceMapProps = {
  services: Service[];
  userCoords: Coordinates | null;
  onRequestLocation: () => void;
  nearestServiceId?: string | null;
};

export function ServiceMap({
  services,
  userCoords,
  onRequestLocation,
  nearestServiceId
}: ServiceMapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mapStatus, setMapStatus] = useState<"idle" | "loading" | "ready" | "fallback">("idle");
  const [routeSummary, setRouteSummary] = useState<string | null>(null);

  const nearest = useMemo(() => {
    if (!userCoords) {
      return null;
    }

    return getNearestService(services, userCoords);
  }, [services, userCoords]);

  const summary = useMemo(() => {
    if (!nearest) {
      return null;
    }

    const base = `${nearest.service.name} примерно в ${formatDistance(nearest.distance)} от вашей точки.`;
    return routeSummary ? `${base} ${routeSummary}` : base;
  }, [nearest, routeSummary]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !mapRef.current || typeof window === "undefined") {
      return;
    }

    let isMounted = true;
    let mapInstance: YMapInstance | null = null;

    const initializeMap = () => {
      if (!window.ymaps || !mapRef.current || !isMounted) {
        return;
      }

      window.ymaps.ready(() => {
        if (!mapRef.current || !isMounted || !window.ymaps) {
          return;
        }

        const map = new window.ymaps.Map(mapRef.current, {
          center: [53.9, 27.5667],
          zoom: 10,
          controls: ["zoomControl"]
        });

        services.forEach((service) => {
          service.coords.forEach((coord) => {
            const isNearest = nearestServiceId === service.id;
            const placemark = new window.ymaps!.Placemark(
              [coord.lat, coord.lng],
              {
                balloonContentHeader: service.name,
                balloonContentBody: `${service.verdict}<br/>${service.addresses.join("<br/>")}`,
                iconCaption: service.name
              },
              {
                preset: isNearest ? "islands#redDotIcon" : "islands#blueDotIcon",
                iconCaptionMaxWidth: "120"
              }
            );

            map.geoObjects.add(placemark);
          });
        });

        if (userCoords) {
          const userPlacemark = new window.ymaps.Placemark(
            [userCoords.lat, userCoords.lng],
            {
              balloonContentHeader: "Вы здесь",
              iconCaption: "Вы"
            },
            {
              preset: "islands#darkBlueCircleDotIcon",
              iconCaptionMaxWidth: "70"
            }
          );

          map.geoObjects.add(userPlacemark);
          map.setCenter([userCoords.lat, userCoords.lng], 11);

          if (nearest && window.ymaps.multiRouter?.MultiRoute) {
            const route = new window.ymaps.multiRouter.MultiRoute(
              {
                referencePoints: [
                  [userCoords.lat, userCoords.lng],
                  [nearest.service.coords[0].lat, nearest.service.coords[0].lng]
                ],
                params: {
                  routingMode: "auto"
                }
              },
              {
                boundsAutoApply: true
              }
            );

            route.model?.events?.add("requestsuccess", () => {
              const activeRoute = route.getActiveRoute?.();
              const duration = activeRoute?.properties?.get("duration.text");
              const distance = activeRoute?.properties?.get("distance.text");

              if (typeof duration === "string" && typeof distance === "string") {
                setRouteSummary(`По маршруту на карте это около ${distance} и ${duration} в пути.`);
              }
            });

            map.geoObjects.add(route);
          } else {
            setRouteSummary(null);
          }
        } else {
          setRouteSummary(null);
        }

        mapInstance = map;
        setMapStatus("ready");
      });
    };

    if (window.ymaps) {
      setMapStatus("loading");
      initializeMap();
    } else {
      setMapStatus("loading");
      const script = document.createElement("script");
      script.src = "https://api-maps.yandex.ru/2.1/?lang=ru_RU";
      script.async = true;
      script.onload = initializeMap;
      script.onerror = () => {
        if (isMounted) {
          setMapStatus("fallback");
        }
      };
      document.body.appendChild(script);
    }

    return () => {
      isMounted = false;
      mapInstance?.destroy?.();
    };
  }, [isVisible, nearest, nearestServiceId, services, userCoords]);

  return (
    <Section
      id="service-map"
      eyebrow="Карта"
      title="Сначала посмотрите ближайшие варианты на карте"
      description="Сразу после первого экрана можно понять, какие сервисы ближе, где вы находитесь и какой вариант имеет смысл открыть первым."
    >
      <div ref={containerRef} className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="surface overflow-hidden p-2">
          <div
            ref={mapRef}
            className="h-[380px] rounded-[22px] bg-slate-100 sm:h-[500px]"
            aria-label="Карта сервисов по ремонту АКПП в Минске"
          >
            {mapStatus !== "ready" ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                <MapPinned className="h-8 w-8 text-sky-700" />
                <p className="max-w-sm text-sm leading-6 text-slate-600">
                  {mapStatus === "fallback"
                    ? "Карта временно не загрузилась. Список сервисов и ручной выбор по адресу остаются доступными."
                    : "Подготавливаем карту сервисов. Блок не мешает первичной загрузке страницы."}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="surface p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-slate-900">Геолокация и ближайший маршрут</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            После разрешения геолокации отметим вашу точку на карте, подсветим ближайший
            сервис и попробуем построить маршрут до него. Если маршрутный модуль не
            отдаст время, останется сортировка по примерному расстоянию.
          </p>
          <Button className="mt-5 w-full sm:w-auto" onClick={onRequestLocation}>
            <LocateFixed className="h-4 w-4" />
            Показать ближайший сервис
          </Button>
          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            {summary ?? "Геолокация не получена. Можно выбрать сервис вручную по карте, району или цене."}
          </div>
          <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-sm leading-6 text-slate-600">
            На карте сразу подписаны названия сервисов у точек, чтобы не приходилось
            угадывать маркеры по всплывающим окнам.
          </div>
          <div className="mt-4 flex items-start gap-2 text-sm leading-6 text-slate-500">
            <Route className="mt-0.5 h-4 w-4 text-sky-700" />
            Маршрут строится как удобное приближение. Для финальной навигации человек все
            равно перейдет в привычные карты или созвонится с сервисом.
          </div>
        </div>
      </div>
    </Section>
  );
}
