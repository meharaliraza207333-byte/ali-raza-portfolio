import { siReact, siNextdotjs, siTypescript, siShopify, siLaravel, siPhp, siWordpress, siMysql } from "simple-icons";
import TechSlider from "./tech-slider";
import HomePage from "./home-page";

const stack = [siReact, siNextdotjs, siTypescript, siShopify, siPhp, siLaravel, siWordpress, siMysql];

export default function Page() {
  return (
    <HomePage>
      <TechSlider>
          {stack.map(({title, path}) => (
            <span key={title}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d={path} /></svg>
              {title}<i aria-hidden="true" />
            </span>
          ))}
      </TechSlider>
    </HomePage>
  );
}
