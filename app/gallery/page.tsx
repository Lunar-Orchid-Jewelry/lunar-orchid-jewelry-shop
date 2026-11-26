import Image from "next/image";
import { basePath } from "../utils";
import Navbar from "../ui/navbar";
import Header from "../ui/header";
import Footer from "../ui/footer";

export default function Home() {
  return (
    <>
      <div className="bg-primary pt-0 font-josefin text-white">
        <Header></Header>
        <Navbar></Navbar>

        {/* Masonry Grid x4 */}
        <section className="max-w-7xl my-10 mx-auto">
          <div className="flex flex-row space-x-4">

            {/*<div className="flex flex-col space-y-4">
              {
                [
                  { path: "images/lunar-orchid-logo.png" },
                  { path: "images/lunar-orchid-logo.png" },
                  { path: "images/lunar-orchid-logo.png" },
                  { path: "images/lunar-orchid-logo.png" },
                ].map((productImage, i) => (
                  <Image
                    key={i}
                    className="rounded-lg object-cover"
                    src={basePath(productImage.path)}
                    alt="gallery-photo"
                    height={300}
                    width={300}
                  />
                ))
              }
            </div>*/}

            <div className="flex flex-col space-y-4">
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-collage-2.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-pride-0.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-ring-0.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-hawk-eye.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
            </div>

            <div className="flex flex-col space-y-4">
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-lunar-moon.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-collage-0.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-aztec.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />

              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-collage-1.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />

            </div>
            <div className="flex flex-col space-y-4">
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-collage-3.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />

              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-eye.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-garnet.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />

            </div>
            <div className="flex flex-col space-y-4">

              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-mask.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-pride-1.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-turqoise-teardrop-1.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
              <Image
                className="rounded-lg object-cover"
                src={basePath("images/gallery-opal-0.jpg")}
                alt="gallery-photo"
                height={300}
                width={300}
              />
            </div>
          </div>
        </section>
      </div>
      <Footer>

      </Footer>
    </>
  );
}
