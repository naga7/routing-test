import React from "react";
import { Button, Input, Select, SelectItem } from "@heroui/react";

export default function Contact() {
  return (
    <>
      <div className="mt-6 bg-gray-200 flex min-h-screen justify-center items-center">
        <div className=" mt-5 w-1/2 shadow rounded-2xl bg-white  p-5">
          <form>
            <div className="flex flex-col gap-4">
              <Input type="text" placeholder="User Name" />
              <Input type="number" placeholder="User Age" />
              <Input type="email" placeholder="User Email" />
              <Input
                type="password"
                placeholder="User Password"
                className=" border-bottom-3 border-[gray]"
              />

              <Button
                type="submit"
                className="my-3 rounded-xl w-40 p-3 "
                color="success"
                variant="shadow"
              >
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
