import {Alert} from "@heroui/react";

export default function MyAlert({message}) {
  return (
    <div className="flex items-center justify-center w-full">
      <div className="flex flex-col w-full">
        <Alert color='danger' title={message} />
      </div>
    </div>
  );
}
