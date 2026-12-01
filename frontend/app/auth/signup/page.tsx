import SignUpForm from "@/components/auth/SignUpForm";
import Logo from "@/components/globals/Logo";
import { generateMetadata } from "@/utils/globals/generateMetadata";
import Link from "next/link";

export const metadata = generateMetadata({
  title: "Registrarse",
  description:
    "Registrate en Lumatha Hotel para reservar y gestionar tus reservas hoteleras",
});

const page = () => {
  return (
    <section className="container flex-col min-h-screen-and-header mx-auto flex justify-center items-center">
      <div className="mb-6 flex items-center flex-col">
        <Logo />
        <h1 className="title-xl">Registrarse</h1>
      </div>
      <div className="card flex flex-col items-center min-h-fit w-full max-w-sm">
        <SignUpForm />
        <div className="mt-4">
          <p className="text-sm">
            ¿Ya tienes una cuenta?{" "}
            <Link href={"/auth/signin"} className="text-black!">
              Iniciar sesión
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default page;
