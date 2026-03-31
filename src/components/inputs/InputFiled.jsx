function InputFiled({ label, name, type, placeholder }) {
  return (
    <label className="flex flex-col gap-1">
      <span>{label}</span>
      <input
        type={type}
        name={name}
        className="input w-full"
        required
        placeholder={placeholder}
      />
    </label>
  );
}

export default InputFiled;
