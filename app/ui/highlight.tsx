import { Product } from "../product/data";
import HighlightTile from "./highlight-tile";

type HighlightProps = {
  title: string;
  button?: HighlightButton;
  products: Record<string, Product>;
};

type HighlightButton = {
  text: string;
  link: string;
};

export default function Highlight(props: HighlightProps) {
  return (
    <>
      <section className="p-4 w-full mx-auto">
            <p className="text-4xl text-center font-cinzel  text-white">{props.title}</p>
          <div className="grid grid-cols-2 lg:flex m-6 p-6 justify-center gap-6 lg:gap-8">
            {Object.entries(props.products).map(([key, item]) => (
              <div
                key={key}
              >
                <HighlightTile key={key} product={item} />
              </div>
            ))}
          </div>

        {!props.button ? (
          <></>
        ) : (
          <div className="text-center mt-8">
            <a
              href={props.button.link}
              className="inline-block bg-secondary text-white px-6 py-2 font-josefin text-xl hover:bg-primary-hover transition-colors rounded-sm"
            >
              {props.button.text}
            </a>
          </div>
        )}
      </section>
    </>
  );
}
