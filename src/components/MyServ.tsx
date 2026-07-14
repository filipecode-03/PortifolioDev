import Devices from '../assets/images/Devices.png'
import HardDrives from '../assets/images/HardDrives.png'
import Infinity from '../assets/images/Infinity.png'

function MyServ() {
    return (
        <section className="bg-[#0D0E11] pt-22 pb-30 px-30">
            <section className='text-center'>
                <h2 className='font-["Inconsolata"] text-[20px] text-[#E3646E]'>Meus serviços</h2>
                <h3 className='text-white text-[24px] font-["Asap"] font-bold'>Veja os projetos em destaque</h3>
            </section>
            <section className="mt-14 grid grid-cols-3 gap-6 w-222 mx-auto">
                <div className='rounded-xl border-3 border-[#121419] p-5'>
                    <img src={Devices} alt="Devices" />
                    <div className='mt-5'>
                        <h4 className='text-[#E2E4E9] font-bold font-["Asap"]'>Websites e Aplicativos</h4>
                        <p className='font-["Maven_Pro"] mt-2 text-[14px] text-[#C0C4CE]'>Desenvolvimento de interfaces</p>
                    </div>
                </div>
                <div className='rounded-xl border-3 border-[#121419] p-5'>
                    <img src={HardDrives} alt="Hard Drives" />
                    <div className='mt-5'>
                        <h4 className='text-[#E2E4E9] font-bold font-["Asap"]'>API e banco de dados</h4>
                        <p className='font-["Maven_Pro"] mt-2 text-[14px] text-[#C0C4CE]'>Criação de serviços do sistema</p>
                    </div>
                </div>
                <div className='rounded-xl border-3 border-[#121419] p-5'>
                    <img src={Infinity} alt="Infinity" />
                    <div className='mt-5'>
                        <h4 className='text-[#E2E4E9] font-bold font-["Asap"]'>DevOps</h4>
                        <p className='font-["Maven_Pro"] mt-2 text-[14px] text-[#C0C4CE]'>Gestão e infraestrutura da aplicação</p>
                    </div>
                </div>
            </section>
        </section>
    )
}

export default MyServ