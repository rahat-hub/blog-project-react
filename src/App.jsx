

export const App = () => {
  return (
    <>
      <NetFlixSeriesCard/>
      <NetFlixSeriesCard/>
      <NetFlixSeriesCard/>
      <NetFlixSeriesCard/>
      <NetFlixSeriesCard/>
    </>
  );
};

const NetFlixSeriesCard = () => {
  const name = "The Gray Man";
  const rating = "8.3";
  const summary = 
    "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis quidem voluptates\n architecto aspernatur exercitationem harum error, illo nobis perferendis iure similique, tenetur neque soluta unde esse laboriosam sed fugiat ipsa?";
  
  const genre = "Crime & Action";

  let age = 19;

    return (
    <div>

      <div>
        <img src="the_gray_man.jpeg" alt="the_gray_man.jpeg"
        width="40%" height= "40%" />
      </div>

      <h2>Name: {name}</h2>
      <h3>Rating: {rating}</h3>
      <p>Summary: {summary}</p>
      <p>Genere: {genre}</p>

      <button style={{
    backgroundColor: age >= 18 ? "red" : "gray",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
  }}>{ age >= 18 ? "Watch Now" : "Not Available"}</button>

    </div>
  );
}
