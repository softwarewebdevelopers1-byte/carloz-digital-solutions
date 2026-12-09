import { products } from "../data/products";
import ProductCard from "../components/products/ProductCard";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";

export default function Products() {
  return (
    <section id="products" className="section section--dark products">
      <div className="container">
        <SectionHeading
          eyebrow="Our products"
          title="Independent products developed in-house."
          intro="Software brands designed, engineered and owned by Carloz Digital Solutions."
        />
        <div className="products__list">
          {products.map((p, i) => (
            <Reveal key={p.id} variant={i % 2 ? "right" : "left"}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
