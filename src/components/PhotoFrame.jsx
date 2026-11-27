import Photo from '../assets/Photo.jpg';

// Replace src/assets/photo.jpg with your own picture (square, 600x600 or larger works best).
export default function PhotoFrame() {
  return (
    <figure className="frame">
      <span className="orbit" aria-hidden="true" />
      <span className="dots" aria-hidden="true" />
      <div className="ring">
        <div className="gap"><img src={Photo} alt="Portrait of Abinaya M" /></div>
      </div>
      <span className="float f1">NestJS</span>
      <span className="float f2">Couchbase</span>
      <figcaption className="badge"><i /> Open to opportunities</figcaption>
    </figure>
  );
}
