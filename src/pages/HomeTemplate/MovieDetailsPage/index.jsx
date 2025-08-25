import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../services/api";
import {format} from "date-fns";

export default function MovieDetailsPage() {
  const { movieID } = useParams();
  // console.log("🤖 ~ MovieDetailsPage ~ movieID:", movieID);
  
  const [movie, setMovie] = useState(null);
  useEffect(() => {
    // call api chi tiết phim
    const getMovieDetails = async () => {
      try {
        const response = await api.get(
          `QuanLyPhim/LayThongTinPhim?MaPhim=${movieID}`
        );
        // console.log("🤖 ~ getMovieDetail ~ response:", response)
        setMovie(response.data.content);
      } catch (error) {
        console.log("🤖 ~ getMovieDetail ~ error:", error);
      }
    };

    getMovieDetails();
  }, []);

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-6 gap-4">
        <div className="col-span-1">
          <img
            src={movie?.hinhAnh}
            className="w-full h-64 object-cover  shadow-2xl"
            alt={movie?.biDanh}
          />
        </div>
        <div className="col-span-5">
          <h1>{movie?.tenPhim}</h1>
          <p>Ngày khởi chiếu: {movie?.ngayKhoiChieu ? format(movie?.ngayKhoiChieu, "dd/MM/yyyy") : ""}</p>
        </div>
      </div>
    </div>
  );
}
