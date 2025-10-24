import Banner from "../Banner";
import NewsLetter from "../NewsLetter";
import PopularGames from "../PopularGames";

export default function Home(){
    return(
        <>
            <Banner />
            <PopularGames />
            <NewsLetter />
        </>
    );
}