import Link from 'next/link';
import { socialLinks } from '@/lib/socialLinks';

export default function ContactPage() {
    return (
        <main className="w-full font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 my-8">
                {/* Left Column: Survivors */}
                <section className="bg-black text-white px-8 py-8 md:p-20 flex flex-col  min-h-[600px]">
                    <div className="max-w-xl mx-auto md:mx-0 w-full space-y-12">
                        <h1 className="text-3xl md:text-4xl font-bold underline decoration-1 underline-offset-[12px] leading-tight">
                            For Survivors
                        </h1>

                        <p className="text-base md:text-lg leading-relaxed font-light text-justify">
                            If you, or someone you know, is at immediate risk or in danger, please call the <a href="tel:15" className="underline hover:no-underline cursor-pointer font-semibold">POLICE (contact number: 15)</a>.
                        </p>

                        <div className="space-y-8 text-base md:text-lg font-light text-justify">
                            <p>
                                Reach out to us on our WhatsApp Helpline (
                                <a
                                    href="https://wa.me/923341122014"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline font-bold hover:no-underline"
                                >
                                    +92 334 1122014
                                </a>
                                ) between 9am to 9pm.
                            </p>

                            <p>
                                Or check our <Link href="/gethelp" className="underline font-bold hover:no-underline">GET HELP</Link> page
                            </p>

                            <p>
                                Or check our <Link href="/survivor-stories" className="underline font-bold hover:no-underline">SURVIVOR'S DIRECTORY</Link> for emergency services near you
                            </p>

                            <p>
                                Or check our other <Link href="/resources" className="underline font-bold hover:no-underline">RESOURCES</Link>
                            </p>
                        </div>
                    </div>
                </section>

                {/* Right Column: Corporates */}
                <section className="bg-[#AC1514] text-white px-4 py-8 md:p-20 flex flex-col  min-h-[600px]">
                    <div className=" md:mx-0 w-full space-y-12">
                        <h1 className="text-3xl md:text-4xl font-bold underline decoration-1 underline-offset-[12px] leading-tight mb-8">
                            For Corporates / NGOs / Financial Institutions / Government Departments
                        </h1>

                        <div className="space-y-8 text-base md:text-lg font-light text-justify">
                            <p className="leading-relaxed">
                                Would you like to collaborate with us, or book a consultation?
                            </p>

                            <p className="font-bold">
                                Get in touch!
                            </p>

                            <div className="space-y-3 text-sm md:text-base">
                                <p>Email: <a href="mailto:thejugnuproject@gmail.com" className="underline hover:no-underline">thejugnuproject@gmail.com</a></p>
                                <p>Monday - Saturday: 9:00 AM - 9:00 PM</p>
                            </div>

                            <div className="flex items-center gap-4 py-4">
                                <span className="font-bold text-base">Social Media:</span>
                                <div className="flex gap-3">
                                    {socialLinks.map(({ label, href, Icon, filled }) => (
                                        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="bg-white rounded-full p-2 text-[#AC1514] hover:bg-gray-100 transition-colors">
                                            <Icon className={`w-5 h-5 ${filled ? 'fill-current' : ''}`} />
                                        </a>
                                    ))}

                                </div>
                            </div>

                            <div className="space-y-4 pt-2 text-justify">
                                <p>Check our <Link href="/consultancy" className="underline hover:no-underline">CONSULTANCY</Link> services</p>
                                <p>Check our <Link href="/training" className="underline hover:no-underline">TRAINING AND DEVELOPMENT</Link> services</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
