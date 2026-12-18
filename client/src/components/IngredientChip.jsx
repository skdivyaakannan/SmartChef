const IngredientChip = ({ name, onRemove, showRemove = true }) => {
  return (
    <div
      className={`flex items-center w-fit min-w-[90px] h-10 px-3.5 bg-[#26364B] border border-[#35445A] rounded-[20px] font-['Inter'] text-sm font-medium text-[#F5F7FA] transition-all duration-300 ease-[ease] hover:bg-[#354A63] hover:border-[#F28C28] motion-reduce:transition-none
        ${
          showRemove
            ? 'justify-between gap-[10px]'
            : 'justify-center gap-0 cursor-default'
        }`}
    >
      <span>{name}</span>

      {showRemove && (
        <button
          className="border-0 bg-transparent text-[#F28C28] text-lg font-semibold cursor-pointer transition-colors duration-300 ease-[ease] hover:text-[#FFAA4C] focus-visible:outline-2 focus-visible:outline-[#FFAA4C] focus-visible:outline-offset-[3px] focus-visible:rounded-[3px] motion-reduce:transition-none"
          onClick={() => onRemove(name)}
        >
          x
        </button>
      )}
    </div>
  );
};

export default IngredientChip;
