import { useEffect } from "react";
import Movie from "./Movie";
import { useSelector, useDispatch } from "react-redux";
import { fetchListMovie } from "./slice";

export default function ListMoviePage() {
  const { data, loading } = useSelector((state) => state.listMovieSlice);
  const dispatch = useDispatch();

  useEffect(() => {
    //call API
    dispatch(fetchListMovie());
  }, []);

  if (loading) return <p>Loading...</p>;

  const renderMovies = () => {
    if (data) {
      return data.map((movie) => {
        return <Movie key={movie.maPhim} movie={movie} />;
      });
    }
  };

  return (
    <div className="container mx-auto">
      <h1>List Movie Page</h1>
      <div className=" grid grid-cols-4 gap-10">{renderMovies()}</div>
    </div>
  );
}
