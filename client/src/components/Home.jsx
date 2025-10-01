import img from '../assets/task.webp';
import Inform from './inform';

const Home = () => {
    return (
        <>
            <main
                className="flex flex-col md:flex-row items-center max-md:text-center justify-between mt-16 pb-16 px-6 sm:px-10 md:px-24 max-w-7xl mx-auto w-full">
                <div className="flex flex-col items-center md:items-start">

                    <h1 className="text-gray-900 font-semibold text-4xl sm:text-4xl md:text-5xl max-w-2xl">
                        Manage Your Tasks  <span className="text-indigo-600 ">Efficiently</span>
                    </h1>
                    <p className="mt-4 text-gray-600 max-w-md text-sm sm:text-base leading-relaxed">
                        Transform your aspirations into accomplishments. Our To-Do app is your partner in success.
                    </p>
                    <div className="flex flex-col md:flex-row items-center mt-8 gap-3">
                        <button
                            className="bg-indigo-600 text-white px-6 px-2.5 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2 hover:bg-indigo-700 transition"
                            type="button">
                            <span>
                                Learn More
                            </span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.821 11.999h13.43m0 0-6.714-6.715m6.715 6.715-6.715 6.715" stroke="#fff"
                                    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div aria-label="Photos of leaders" className="mt-12 md:mt-0 md:ml-16">
                    <img src={img} alt="A person working on a laptop" className="w-80 h-80 md:w-120 md:h-120 rounded-lg shadow-md object-cover" />

                </div>
            </main>
            <Inform />
        </>
    );
};

export default Home;
