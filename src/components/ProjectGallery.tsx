import ProjectImage from "@/components/ProjectImage";

interface ProjectGalleryProps {
  images: { src: string; alt: string }[];
}

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  return (
    <div className="project-gallery">
      {images.map((image, index) => (
        <figure
          key={image.src}
          className={`project-gallery-item ${index === 0 ? "project-gallery-featured" : ""}`}
        >
          <div className="project-gallery-image-wrap">
            <ProjectImage
              src={image.src}
              alt={image.alt}
              className="project-gallery-image"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
          <figcaption className="project-gallery-caption">{image.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
