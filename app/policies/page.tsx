import Image from "next/image";
import { basePath } from "../utils";
import Navbar from "../ui/navbar";
import Header from "../ui/header";
import Footer from "../ui/footer";

export default function Policies() {
  return (
    <>
      <section className=" bg-primary p-10">
        <Header></Header>
        <Navbar></Navbar>
        <div className="bg-secondary-50 m-10 p-10 max-w-7xl mx-auto">
          <div className="">
            <p className="text-white text-lg font-cinzel p-4">Welcome!</p>
          </div>
          <div>
            <p className="text-white text-xl font-cinzel p-4">
              Why is there no shopping cart!?
            </p>
            <p className="text-white text-lg font-josefine mb-10">
              This is a hand coded website by yours truly. That being said, I have not learned how to implement all the features needed for a fully functional e-commerce store yet. Checkout is completed through stripe however, unfortunately only allows one item to be purchased per transaction. I compensate for this by offering free shipping on all U.S. orders. If you wish to purchase multiple items, simply checkout separately for each item. Items ordered within the same 24hr period will be shipped together.
            </p>
          </div>
          <div>
            <p className="text-white text-lg font-cinzel p-4">
              Do you accept returns?
            </p>
            <p className="text-white text-md font-josefine mb-10">
              Returns are accepted for 15 days after purchase. To initiate a return, email lunarorchidjewelry@gmail.com. The item must be in original condition with no damage. Upon receipt of the item, a refund will be initiated. Buyer pays return shipping.
            </p>
          </div>
          <div>
            <p className="text-white text-lg font-cinzel p-4">Shipping?</p>
            <p className="text-white text-md font-josefine mb-10">
              I currently offer free USPS ground shipping in the U.S.. I will be expanding shipping options in the future. If you need an order expedited, email lunarorchidjewelry@gmail.com.
            </p>
          </div>

          <div>
            <p className="text-white text-lg font-cinzel p-4">
              How do I take care of my jewelry?
            </p>
            <p className="text-white text-md font-josefine mb-10">
              The short answer - Keep your jewelry dry and out of direct sunlight when not in use. Water and sunlight can cause metals to change color and tarnish. For more in depth instructions for jewelry care, cleaning, and extending jewelry life, check out my blog(coming soon!).
            </p>
          </div>

          <div>
            <p className="text-white text-lg font-cinzel p-4">
              How do I take care of my jewelry?
            </p>
            <p className="text-white text-md font-josefine mb-10">
              The short answer - Keep your jewelry dry and out of direct sunlight when not in use. Water and sunlight can cause metals to change color and tarnish. For more in depth instructions for jewelry care, cleaning, and extending jewelry life, check out my blog(coming soon!).
            </p>
          </div>

        </div>
        <Footer></Footer>
      </section>
    </>
  );
}
