export default function Counter({count, setCount}) {

    console.log("Counter Component Rendered");    

    return(
        <div className="flex flex-col items-center justify-center p-5 bg-gray-600 rounded-lg shadow">
            <h1 className="text-3xl font-bold text-gray-200 mb-4">Counter</h1>
            <p className="text-lg text-green-600 mb-6 font-bold">Count: {count}</p>
            <button className="px-6 py-2 bg-amber-600 text-white font-bold rounded hover:bg-red-500 transition duration-300"
            onClick={() => setCount(count + 1)}>
                افزودن
            </button>
        </div>
    );

}