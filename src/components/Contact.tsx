import BackgroundFooter from '../assets/images/Background_Contacts.png'
import { LinkedinLogoIcon, ArrowUpRightIcon, InstagramLogoIcon, GithubLogoIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";

function Contact() {
    return (
        <footer className="bg-cover bg-center px-30 pt-32 pb-50" style={{ backgroundImage: `url(${BackgroundFooter})` }}>
            <section className='text-center flex flex-col gap-2'>
                <h2 className='font-["Inconsolata"] text-[20px] text-[#BB72E9]'>Contato</h2>
                <h3 className='text-white text-[24px] font-["Asap"] font-bold'>Gostou do meu trabalho</h3>
                <p className='font-[Maven_Pro] text-[#878EA1]'>Entre em contato ou acompanhe as minhas redes sociais!</p>
            </section>
            <section className='flex flex-col gap-4 w-100 mx-auto mt-12'>
                <div className="group cursor-pointer bg-[#292C34] p-5 rounded-lg border border-transparent flex items-center justify-between transition-all duration-300 ease-out hover:border-[#3996DB] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(57,150,219,0.2)]">
                    <div className="flex items-center gap-3">
                        <LinkedinLogoIcon size={28} className="text-[#878EA1] transition-colors duration-300 group-hover:text-[#3996DB]" />
                        <p className="text-white">LinkedIn</p>
                    </div>
                    <ArrowUpRightIcon size={20} className="text-[#3996DB] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="group cursor-pointer bg-[#292C34] p-5 rounded-lg border border-transparent flex items-center justify-between transition-all duration-300 ease-out hover:border-[#3996DB] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(57,150,219,0.2)]">
                    <div className="flex items-center gap-3">
                        <InstagramLogoIcon size={28} className="text-[#878EA1] transition-colors duration-300 group-hover:text-[#3996DB]" />
                        <p className="text-white">Instagram</p>
                    </div>
                    <ArrowUpRightIcon size={20} className="text-[#3996DB] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="group cursor-pointer bg-[#292C34] p-5 rounded-lg border border-transparent flex items-center justify-between transition-all duration-300 ease-out hover:border-[#3996DB] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(57,150,219,0.2)]">
                    <div className="flex items-center gap-3">
                        <GithubLogoIcon size={28} className="text-[#878EA1] transition-colors duration-300 group-hover:text-[#3996DB]" />
                        <p className="text-white">GitHub</p>
                    </div>
                    <ArrowUpRightIcon size={20} className="text-[#3996DB] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="group cursor-pointer bg-[#292C34] p-5 rounded-lg border border-transparent flex items-center justify-between transition-all duration-300 ease-out hover:border-[#3996DB] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(57,150,219,0.2)]">
                    <div className="flex items-center gap-3">
                        <EnvelopeSimpleIcon size={28} className="text-[#878EA1] transition-colors duration-300 group-hover:text-[#3996DB]" />
                        <p className="text-white">LinkedIn</p>
                    </div>
                    <ArrowUpRightIcon size={20} className="text-[#3996DB] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
            </section>
        </footer>
    )
}

export default Contact