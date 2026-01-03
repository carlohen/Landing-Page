import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
    return (
        <footer className="border-t border-white/10">
            <div className="max-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-center md:justify-star gap-2">
                    <Link href="/">
                        <Image
                            src="/logo.svg"
                            alt="Logo Site"
                            width={116}
                            height={32}
                        />
                    </Link>

                    <nav className="flex flex-col ">
                        <Link href="/termos-de-uso">Termos de Uso</Link>
                        <Link href="/politica-de-privacidade">Política de Privacidade</Link>
                        <Link href="/feedback">Feedback</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}