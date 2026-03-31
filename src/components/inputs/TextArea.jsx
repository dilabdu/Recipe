function TextArea({ name, placeholder }) {
  return (
    <label className="flex flex-col gap-1 mt-4">
      <span>{name}</span>
      <textarea
        name={name}
        className="textarea w-full"
        placeholder={placeholder}
      />
    </label>
  );
}

export default TextArea;
