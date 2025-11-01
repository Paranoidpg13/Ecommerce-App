import Hero from './Hero';

const NotFound = () => {
    return (
        <>
        <Hero 
            text="Sorry Page Not Found" 
            subtitle="You Have Landed Elsewhere" 
            backdrop={'./images/backdrop.jpg'} />
        <div className="notfound">
        
        </div>
        
        
        
        </>

    );
}
export default NotFound;