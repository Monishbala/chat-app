import axios from "axios";

const uploadClodinary = async (file) => {

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "images_preset");
    console.log(data);


    try {
        const cloudName = "dthvqriat";

        const api = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

        const res = await axios.post(api, data);

        const { secure_url } = res.data;

        return secure_url;

    } catch (error) {
        console.log(error);
    }
};

export default uploadClodinary;