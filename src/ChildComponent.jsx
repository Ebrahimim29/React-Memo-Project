const ChildComponent = () => {

    console.log("ChildComponent Rendered");

    return (
        <div className="flex flex-col items-center justify-center p-5 bg-sky-400 rounded-lg shadow">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Welcome To React Memo</h1>
            <p className="text-lg text-gray-500 mb-6">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate nihil quia minus minima placeat dolorem, hic ab laborum tenetur iure.</p>
        </div>
    );    
};

export default ChildComponent;