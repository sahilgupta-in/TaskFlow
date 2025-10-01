import { MdOutlineSecurity } from "react-icons/md";
import { BsFillLightningChargeFill } from "react-icons/bs";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

export default function Example() {
    return (
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 px-6 md:px-10 py-10 justify-center bg-gray-100">
            <div className="p-6 md:p-8 bg-white rounded-lg shadow text-sm max-w-80 flex-1">
                <MdOutlineSecurity size={45} className="text-blue-500" />
                <p className="text-gray-900 text-xl font-semibold ml-2 mt-2">Secure & Private</p>
                <p className="text-gray-500 mt-3 ml-2">Your data is protected with industry-standard encryption and JWT authentication.</p>

            </div>
            <div className="p-6 md:p-8 bg-white rounded-lg shadow text-sm max-w-80 flex-1">
                <BsFillLightningChargeFill size={45} className="text-blue-500" />
                <p className="text-gray-900 text-xl font-semibold ml-2 mt-2">Lightning Fast</p>
                <p className="text-gray-500 mt-3 ml-2">Built with modern technologies for instant response and seamless performance.</p>

            </div>
            <div className="p-6 md:p-8 bg-white rounded-lg shadow text-sm max-w-80 flex-1">
                <IoMdCheckmarkCircleOutline size={45} className="text-blue-500" />
                <p className="text-gray-900 text-xl font-semibold ml-2 mt-2">Easy to Use</p>
                <p className="text-gray-500 mt-3 ml-2">Intuitive interface designed for productivity. Get started in seconds.</p>

            </div>
        </div>
    );
};
