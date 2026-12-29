import SignInForm from "@modules/auth/components/SignInForm";
import Logo from "@globals/components/Logo";
import { generateMetadata } from "@globals/utils/generateMetadata";
import Link from "next/link";

export const metadata = generateMetadata({
  title: "Iniciar sesión",
  description: "Inicia sesión en tu cuenta para reservar hoteles",
});

const Page = () => {
  return (
    <section className="container flex-col min-h-screen-and-header mx-auto flex justify-center items-center">
      <div className="mb-6 flex items-center flex-col">
        <Logo />
        <h1 className="title-xl">Iniciar sesión</h1>
      </div>
      <div className="card flex flex-col items-center min-h-fit w-full max-w-sm">
        <SignInForm />
        <div className="mt-4">
          <p className="text-sm">
            ¿No tienes una cuenta?{" "}
            <Link href={"/auth/signup"} className="text-black!">
              Registrarse
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Page;
