import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";

export default function ActionPicker({ onAddAction }) {
  return (
    <>
      <h2>select actions</h2>
      <Picker
        data={data}
        set="native"
        onEmojiSelect={(emoji) => onAddAction(emoji)}
        theme="light"
        previewPosition="none"
      />
    </>
  );
}
