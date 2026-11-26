import Image from "next/image";
import { basePath } from "../utils";
import Navbar from "../ui/navbar";
import Header from "../ui/header";
import Footer from "../ui/footer";


export default function Policies() {
  return (
    <>
      <section className=" bg-primary">
        <Header></Header>
        <Navbar></Navbar>
        <div className="bg-secondary-50 max-w-7xl mx-auto m-10 p-10">
          <p className="text-white text-lg font-cinzel ">Welcome!</p>

        </div>
        <Footer></Footer>
      </section>
    </>
  );
}
