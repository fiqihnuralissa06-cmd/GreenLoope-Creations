import { useState, useEffect, useCallback } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { MapPin, Store, RotateCcw, Phone, User, PackageCheck } from 'lucide-react';
import { WasteCollectionPoint, PartnerOutlet } from '../types';

export type MapLayerFilter = 'all' | 'collection' | 'outlet';

const PANGKALPINANG_CENTER = { lat: -2.1245, lng: 106.126 };

interface AdvancedMarkerWithRefProps {
  key?: string;
  position: google.maps.LatLngLiteral;
  title: string;
  zIndex: number;
  isSelected: boolean;
  variant: 'collection' | 'outlet';
  onMarkerClick: (marker: google.maps.marker.AdvancedMarkerElement) => void;
}

function AdvancedMarkerWithRef({
  position,
  title,
  zIndex,
  isSelected,
  variant,
  onMarkerClick,
}: AdvancedMarkerWithRefProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <AdvancedMarker
      ref={markerRef}
      position={position}
      title={title}
      zIndex={zIndex}
      onClick={() => {
        if (marker) {
          onMarkerClick(marker);
        }
      }}
    >
      {variant === 'collection' ? (
        <Pin
          background={isSelected ? '#064E3B' : '#059669'}
          borderColor="#064E3B"
          glyphColor="#FFFFFF"
          glyphText="T"
          scale={isSelected ? 1.25 : 1.05}
        />
      ) : (
        <Pin
          background={isSelected ? '#9A442B' : '#C26D53'}
          borderColor="#9A442B"
          glyphColor="#FFFFFF"
          glyphText="G"
          scale={isSelected ? 1.25 : 1.05}
        />
      )}
    </AdvancedMarker>
  );
}

interface PangkalpinangMapProps {
  collectionPoints: WasteCollectionPoint[];
  partnerOutlets: PartnerOutlet[];
  selectedId: string | null;
  onSelectLocation: (type: 'collection' | 'outlet', id: string) => void;
  onChooseDropOffPoint?: (pointId: string) => void;
  compact?: boolean;
}

export default function PangkalpinangMap({
  collectionPoints,
  partnerOutlets,
  selectedId,
  onSelectLocation,
  onChooseDropOffPoint,
  compact = false,
}: PangkalpinangMapProps) {
  const [layer, setLayer] = useState<MapLayerFilter>('all');
  const [selectedMarker, setSelectedMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const googleMap = useMap();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const selectedPoint =
    collectionPoints.find((p) => p.point_id === selectedId) || null;
  const selectedOutlet =
    partnerOutlets.find((o) => o.outlet_id === selectedId) || null;

  const showPoints = layer === 'all' || layer === 'collection';
  const showOutlets = layer === 'all' || layer === 'outlet';

  // Pan Google Map smoothly when selectedId changes from directory or quick pills
  useEffect(() => {
    if (!googleMap || !selectedId) return;
    const pt = collectionPoints.find((p) => p.point_id === selectedId);
    const out = partnerOutlets.find((o) => o.outlet_id === selectedId);
    const target = pt || out;
    if (target) {
      googleMap.panTo({ lat: target.lat, lng: target.lng });
    }
  }, [googleMap, selectedId, collectionPoints, partnerOutlets]);

  const handleCollectionMarkerClick = useCallback(
    (point: WasteCollectionPoint, marker: google.maps.marker.AdvancedMarkerElement) => {
      onSelectLocation('collection', point.point_id);
      setSelectedMarker(marker);
      setInfoOpen(true);
    },
    [onSelectLocation]
  );

  const handleOutletMarkerClick = useCallback(
    (outlet: PartnerOutlet, marker: google.maps.marker.AdvancedMarkerElement) => {
      onSelectLocation('outlet', outlet.outlet_id);
      setSelectedMarker(marker);
      setInfoOpen(true);
    },
    [onSelectLocation]
  );

  const handleResetView = () => {
    setInfoOpen(false);
    setSelectedMarker(null);
    if (googleMap) {
      googleMap.panTo(PANGKALPINANG_CENTER);
      googleMap.setZoom(13);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      {/* Map Toolbar */}
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setLayer('all');
              setInfoOpen(false);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layer === 'all'
                ? 'bg-white text-emerald-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua Titik ({collectionPoints.length + partnerOutlets.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setLayer('collection');
              setInfoOpen(false);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layer === 'collection'
                ? 'bg-white text-emerald-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Titik Setor Sampah ({collectionPoints.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setLayer('outlet');
              setInfoOpen(false);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layer === 'outlet'
                ? 'bg-white text-emerald-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Gerai Mitra ({partnerOutlets.length})
          </button>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Pusatkan Pangkalpinang</span>
        </button>
      </div>

      {/* Main Map + Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Google Maps Canvas */}
        <div
          className={`lg:col-span-8 ${
            compact ? 'h-[340px] sm:h-[380px]' : 'h-[440px] sm:h-[500px]'
          } relative bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200`}
        >
          {apiKey ? (
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={PANGKALPINANG_CENTER}
              defaultZoom={13}
              gestureHandling={compact ? 'cooperative' : 'greedy'}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              mapTypeControl={false}
              streetViewControl={false}
              className="w-full h-full"
            >
              {showPoints &&
                collectionPoints.map((pt, idx) => (
                  <AdvancedMarkerWithRef
                    key={pt.point_id}
                    position={{ lat: pt.lat, lng: pt.lng }}
                    title={`${pt.point_id} · ${pt.name}`}
                    zIndex={selectedId === pt.point_id ? 1000 : idx + 1}
                    isSelected={selectedId === pt.point_id}
                    variant="collection"
                    onMarkerClick={(marker) => handleCollectionMarkerClick(pt, marker)}
                  />
                ))}

              {showOutlets &&
                partnerOutlets.map((outlet, idx) => (
                  <AdvancedMarkerWithRef
                    key={outlet.outlet_id}
                    position={{ lat: outlet.lat, lng: outlet.lng }}
                    title={`${outlet.outlet_id} · ${outlet.name}`}
                    zIndex={selectedId === outlet.outlet_id ? 1000 : 100 + idx}
                    isSelected={selectedId === outlet.outlet_id}
                    variant="outlet"
                    onMarkerClick={(marker) => handleOutletMarkerClick(outlet, marker)}
                  />
                ))}

              {infoOpen && selectedMarker && (selectedPoint || selectedOutlet) && (
                <InfoWindow
                  anchor={selectedMarker}
                  maxWidth={280}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  {selectedPoint ? (
                    <div className="p-1 space-y-1.5 text-slate-900">
                      <p className="font-mono text-[11px] font-bold text-emerald-800">
                        {selectedPoint.point_id} · Titik Setor
                      </p>
                      <h4 className="font-bold text-sm leading-snug">{selectedPoint.name}</h4>
                      <p className="text-xs text-slate-600">{selectedPoint.address}</p>
                      <p className="text-xs text-emerald-900 font-medium">
                        Jenis: {selectedPoint.waste_type}
                      </p>
                      <p className="font-mono text-xs text-slate-800 tabular-nums">
                        Kapasitas: {selectedPoint.current_load_kg} / {selectedPoint.capacity_kg} kg
                      </p>
                    </div>
                  ) : selectedOutlet ? (
                    <div className="p-1 space-y-1.5 text-slate-900">
                      <p className="font-mono text-[11px] font-bold text-[#9A442B]">
                        {selectedOutlet.outlet_id} · Gerai Mitra
                      </p>
                      <h4 className="font-bold text-sm leading-snug">{selectedOutlet.name}</h4>
                      <p className="text-xs text-slate-700">
                        Pemilik: <strong>{selectedOutlet.owner_name}</strong>
                      </p>
                      <p className="font-mono text-xs text-slate-800 tabular-nums">
                        Kontak: {selectedOutlet.contact_phone}
                      </p>
                      <p className="text-xs text-slate-600">{selectedOutlet.address}</p>
                    </div>
                  ) : null}
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center bg-slate-50">
              <div className="max-w-sm space-y-2">
                <MapPin className="h-8 w-8 text-emerald-800 mx-auto" />
                <p className="font-display font-bold text-sm text-slate-900">
                  Kunci Google Maps Belum Terpasang
                </p>
                <p className="text-xs text-slate-600">
                  Silakan aktifkan kunci Google Maps melalui pengaturan AI Studio untuk memuat peta interaktif Kota Pangkalpinang.
                </p>
              </div>
            </div>
          )}

          {/* Map Legend Overlay */}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3 py-2 flex flex-wrap items-center gap-4 text-[11px] text-slate-700 shadow-sm pointer-events-none">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block border border-white shadow-xs" />
              <span>T = Titik Setor Sampah</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#C26D53] inline-block border border-white shadow-xs" />
              <span>G = Gerai Mitra Suvenir</span>
            </span>
          </div>
        </div>

        {/* Location Details Inspector Panel */}
        <div className="lg:col-span-4 p-5 flex flex-col justify-between bg-white">
          {selectedPoint ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <p className="font-mono text-xs text-emerald-700 font-semibold">
                    {selectedPoint.point_id} · {selectedPoint.district}
                  </p>
                  <h3 className="font-display font-bold text-lg text-slate-900 mt-0.5">
                    {selectedPoint.name}
                  </h3>
                </div>
                <span className="p-2 rounded-lg bg-emerald-50 text-emerald-800 shrink-0">
                  <MapPin className="h-4 w-4" />
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Alamat Lengkap</p>
                  <p className="text-slate-800 mt-0.5 leading-snug">{selectedPoint.address}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-medium">Jenis Plastik Diterima</p>
                  <p className="text-emerald-900 font-medium mt-0.5">{selectedPoint.waste_type}</p>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-500 font-medium">Kapasitas Tampung</span>
                    <span className="font-mono font-semibold text-slate-800 tabular-nums">
                      {selectedPoint.current_load_kg} / {selectedPoint.capacity_kg} kg
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-700 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round((selectedPoint.current_load_kg / selectedPoint.capacity_kg) * 100)
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 tabular-nums">
                    Sisa ruang tersedia:{' '}
                    {Math.max(0, selectedPoint.capacity_kg - selectedPoint.current_load_kg)} kg
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <p>Jam Operasional: {selectedPoint.operating_hours}</p>
                  <p className="font-mono tabular-nums">Kontak Pos: {selectedPoint.contact}</p>
                  <p className="font-mono text-[11px] text-slate-400 tabular-nums">
                    Koordinat: {selectedPoint.lat.toFixed(4)}, {selectedPoint.lng.toFixed(4)}
                  </p>
                </div>
              </div>

              {onChooseDropOffPoint && (
                <button
                  type="button"
                  onClick={() => onChooseDropOffPoint(selectedPoint.point_id)}
                  className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <PackageCheck className="h-4 w-4" />
                  <span>Pilih Titik Setor Ini</span>
                </button>
              )}
            </div>
          ) : selectedOutlet ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <p className="font-mono text-xs text-[#A5533B] font-semibold">
                    {selectedOutlet.outlet_id} · {selectedOutlet.district}
                  </p>
                  <h3 className="font-display font-bold text-lg text-slate-900 mt-0.5">
                    {selectedOutlet.name}
                  </h3>
                </div>
                <span className="p-2 rounded-lg bg-[#C26D53]/10 text-[#A5533B] shrink-0">
                  <Store className="h-4 w-4" />
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Pemilik Gerai</p>
                  <p className="text-slate-900 font-semibold mt-0.5 inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-slate-400" />
                    {selectedOutlet.owner_name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-medium">Kontak Telepon / WhatsApp</p>
                  <p className="font-mono text-slate-800 mt-0.5 inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-emerald-700" />
                    {selectedOutlet.contact_phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-medium">Alamat Gerai</p>
                  <p className="text-slate-800 mt-0.5 leading-snug">{selectedOutlet.address}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-medium">Produk Unggulan Tersedia</p>
                  <p className="text-slate-700 text-xs mt-0.5 leading-relaxed">
                    {selectedOutlet.specialty}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                  <p>Jam Buka: {selectedOutlet.operating_hours}</p>
                  <p className="font-mono text-[11px] text-slate-400 tabular-nums">
                    Koordinat: {selectedOutlet.lat.toFixed(4)}, {selectedOutlet.lng.toFixed(4)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col justify-center text-left space-y-3 py-6">
              <p className="font-display font-bold text-base text-slate-900">
                Pilih Penanda di Google Maps
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Klik pin hijau bertanda <strong>T</strong> untuk melihat kapasitas dan jenis plastik di titik setor sampah, atau pin terakota <strong>G</strong> untuk informasi pemilik dan kontak gerai suvenir mitra di Kota Pangkalpinang.
              </p>
            </div>
          )}

          {/* Quick Selector Strip */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-[11px] font-medium text-slate-500 mb-2">Pintasan Lokasi Cepat:</p>
            <div className="flex flex-wrap gap-1.5">
              {collectionPoints.slice(0, 3).map((pt) => (
                <button
                  key={pt.point_id}
                  type="button"
                  onClick={() => onSelectLocation('collection', pt.point_id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap ${
                    selectedId === pt.point_id
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {pt.point_id}
                </button>
              ))}
              {partnerOutlets.slice(0, 2).map((out) => (
                <button
                  key={out.outlet_id}
                  type="button"
                  onClick={() => onSelectLocation('outlet', out.outlet_id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap ${
                    selectedId === out.outlet_id
                      ? 'bg-[#C26D53] text-white border-[#C26D53]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {out.outlet_id}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
