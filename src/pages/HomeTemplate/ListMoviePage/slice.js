import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./../../../services/api";

const initialState = {
  loading: false,
  data: null,
  error: null,
};
// xử lý middle ware, đối số thứ 1 là đặt tên........ dirname mai mốt làm dự án khác cần truyền thì bỏ vô, còn hiện tại gán tạm cho không bị lỗi
// cách này sử dụng khi chưa tạo file api.js
// export const fetchListMovie = createAsyncThunk(
//   "ListMovie/fetchData",
//   async (__dirname, { rejectWithValue }) => {
//     try {
//       const result = await axios({
//         url: "https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayDanhSachPhim?maNhom=GP07",
//         method: "GET",
//         headers: {
//           TokenCybersoft:
//             "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA4MyIsIkhldEhhblN0cmluZyI6IjE4LzAxLzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc2ODY5NDQwMDAwMCIsIm5iZiI6MTc0MTg4ODgwMCwiZXhwIjoxNzY4ODQ1NjAwfQ.rosAjjMuXSBmnsEQ7BQi1qmo6eVOf1g8zhTZZg6WSx4",
//         },
//       });
//       return result.data.content;
//     } catch (error) {
//       return rejectWithValue(error);
//     }
//   }
// );

export const fetchListMovie = createAsyncThunk(
  "ListMovie/fetchData",
  async (__dirname, { rejectWithValue }) => {
    try {
      const result = await api.get("QuanLyPhim/LayDanhSachPhim?maNhom=GP07");
      return result.data.content;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const listMovieSlice = createSlice({
  name: "ListMovieSlice",
  initialState,
  // nếu xử lý trong component, cần handle trong reducer vì viết ở đây
  reducers: {},
  // call tới sever để cập nhật initialState nên viết ở extra
  extraReducers: (builder) => {
    //đối số thứ 1 đại diện cho tình huống chờ lấy dữ liệu
    builder.addCase(fetchListMovie.pending, (state) => {
      state.loading = true;
    });
    //tình huống đại diện thành công
    builder.addCase(fetchListMovie.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    // lỗi
    builder.addCase(fetchListMovie.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default listMovieSlice.reducer;
