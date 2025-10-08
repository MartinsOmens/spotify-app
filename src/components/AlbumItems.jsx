import React from "react";
import { useNavigate } from "react-router-dom";

const AlbumItems = ({ id, name, image, desc }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/album/${id}`)}
      className="min-w-[120px] px-3 p-2 rounded cursor-pointer hover:bg-[#ffffff26]">
      <img src={image} alt="" className="rounded" />
      <p className="font-bold mt-2 mb-1">{name}</p>
      <p className="text-slate-200 text-sm mb-2">{desc}</p>
    </div>
  );
};

export default AlbumItems;
