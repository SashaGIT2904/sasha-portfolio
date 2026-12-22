import { site } from "../config";
import { useI18n } from "../i18n";
import { PhotoGallery } from "./PhotoGallery";
import { Slicer } from "./Slicer";

export function Maker() {
  const { t } = useI18n();
  return (
    <section id="maker" className="border-t border-line">
      <div className="shell grid items-center gap-x-16 gap-y-8 py-14 md:grid-cols-[1fr_20rem] md:py-16">
        <div>
          <h2 className="wide text-2xl">{t.maker.title}</h2>
          <div className="mt-4 max-w-[34rem] space-y-3 text-pretty">
            {t.maker.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="text-[0.9375rem] text-mute">
              {t.maker.hint} {t.maker.note}
            </p>
          </div>
        </div>
        <div className="w-full max-w-80">
          <Slicer />
        </div>
      </div>
      {site.makerPhotos.length > 0 && <PhotoGallery />}
    </section>
  );
}
