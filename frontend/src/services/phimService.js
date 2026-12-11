import axios from "axios";

export const layDanhSachPhim = () => {
    return axios.get("https://web-dat-ve-xem-phim-api.onrender.com/api/phim");
};
export const layChiTietPhim = (id) => {
    return axios.get(
        `https://web-dat-ve-xem-phim-api.onrender.com/api/phim/${id}`
    );
};