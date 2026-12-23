import { ShimmerImage } from "@/components/ui/ShimmerImage";
import { profile } from "@/data/profile";

export function ProfileImage() {
  return (
    <div className="profile-image">
      <div className="profile-image__halo" aria-hidden="true" />
      <div className="profile-image__ground" aria-hidden="true" />
      <ShimmerImage
        src={profile.photo.src}
        alt={profile.photo.alt}
        fill
        sizes="(max-width: 767px) 82vw, (max-width: 1023px) 44vw, 32vw"
        quality={75}
        preload
        fetchPriority="high"
        className="portrait-image"
        shimmerClassName="portrait-shimmer"
      />
      <div className="profile-image__edge" aria-hidden="true" />
    </div>
  );
}
