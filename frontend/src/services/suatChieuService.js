import axios from "axios";

export const layLichChieu = () => {

    return axios.get(
        "https://web-dat-ve-xem-phim-api.onrender.com/api/lich-chieu"
    );

};