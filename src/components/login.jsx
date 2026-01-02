import { IconDoorEnter } from "@tabler/icons-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "./ui/button";

export default function Login({ setLoaded, setUserName }) {
  const { register, handleSubmit } = useForm();

  const submit = (data) => {
    setUserName(data.nombreUsuario);
    setLoaded(true);
  };

  return (
    <div className="flex flex-col h-full w-full">
      <form
        onSubmit={handleSubmit(submit)}
        className="h-32 p-8 text-black grid grid-cols-[1fr,5fr,1fr] gap-5 items-center justify-center w-full bg-red-500"
      >
        <p className="text-left text-xl flex align-bottom font-bold ">Name:</p>
        <input
          type="text"
          maxLength={20}
          className="p-2 font-bold  border-black border-2 rounded-xl text-center"
          {...register("nombreUsuario", {
            required: "Name is required",
          })}
        />
        <Button
          variant="ghost"
          className="p-2 rounded-lg bg-red-700 hover:bg-red-800 hover:text-white text-white flex gap-2 items-center justify-center 
          transition duration-300 "
          type="submit"
        >
          ENTER <IconDoorEnter size={30} />
        </Button>
      </form>
    </div>
  );
}
