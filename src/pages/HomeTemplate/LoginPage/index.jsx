import { useEffect, useState } from "react";
import api from "../../../services/api";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  //cách tạo 1
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  // cách tạo khác (object)
  const [state, setState] = useState({
    values: {
      //lưu thông tin nhập từ người dùng
      taiKhoan: "",
      matKhau: "",
    },
    errors: {
      //values có thuộc tính gì thì errors cũng phải đặt tên giống vậy
      taiKhoan: "",
      matKhau: "",
    },
  });
  //tham số event là tham số mặc định
  const handleOnChange = (event) => {
    // console.log(event.target.value);
    //event.target giống như document.getElementByID
    // const value = event.target.value;
    // const name = event.target.name;
    const { name, value } = event.target;

    //lưu value taiKhoan vào state
    setState({
      ...state, //giữ nguyên các giá trị còn lại trong state
      values: {
        ...state.values,
        [name]: value,
      },
    });
  };

  const handleError = (event) => {
    const { name, value } = event.target;
    let mess = value.trim() === "" ? `${name} không được để trống` : "";

    if (value.trim()) {
      switch (name) {
        case "taiKhoan":
          // yêu cầu: phải có ít nhất 1 chữ và 1 số
          const regexTaiKhoan = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/;
          if (!regexTaiKhoan.test(value)) {
            mess = "Tài khoản phải chứa cả chữ và số";
          }
          break;

        case "matKhau":
          // yêu cầu: ít nhất 1 chữ hoa, 1 chữ thường, 1 số
          const regexMatKhau = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]+$/;
          if (!regexMatKhau.test(value)) {
            mess = "Mật khẩu phải có chữ hoa, chữ thường và số";
          }
          break;

        default:
          break;
      }
    }

    // cập nhật state.errors
    setState({
      ...state,
      errors: {
        ...state.errors,
        [name]: mess,
      },
    });
  };

  const handleOnSubmit = async (event) => {
    //ngăn chặn hành vi mặc định(load lại trang) của form
    event.preventDefault();
    try {
      const response = await api.post("QuanLyNguoiDung/DangNhap", state.values);
      console.log("🤖 ~ handleOnSubmit ~ response:", response);
      const user = response.data.content;
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        if (user.maLoaiNguoiDung === "QuanTri") {
          navigate("admin/dashboard");
        } else {
          navigate("/");
        }
      }
    } catch (error) {
      console.log("🤖 ~ handleOnSubmit ~ error:", error);
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.maLoaiNguoiDung === "QuanTri") {
      return <Navigate to="/admin/dashboard" />;
    }
    if (user && user.maLoaiNguoiDung !== "QuanTri") {
      return <Navigate to="/" />;
    }
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-5">ĐĂNG NHẬP</h1>

      <form className="max-w-sm mx-auto" onSubmit={handleOnSubmit}>
        <div className="mb-5">
          <label
            htmlFor="email"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Tài khoản
          </label>
          <input
            //name của thẻ input bắt buộc phải trùng với thuộc tính trong state
            name="taiKhoan"
            onChange={handleOnChange}
            onBlur={handleError}
            type="taiKhoan"
            id="taiKhoan"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
          />

          {state.errors.taiKhoan && (
            <div
              className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400"
              role="alert"
            >
              {state.errors.taiKhoan}
            </div>
          )}
        </div>
        <div className="mb-5">
          <label
            htmlFor="password"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Mật khẩu
          </label>
          <input
            name="matKhau"
            onChange={handleOnChange}
            onBlur={handleError}
            type="password"
            id="matKhau"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
          />
          {state.errors.matKhau && (
            <div
              className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400"
              role="alert"
            >
              {state.errors.matKhau}
            </div>
          )}
        </div>
        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Đăng nhập
        </button>
      </form>
    </div>
  );
}
