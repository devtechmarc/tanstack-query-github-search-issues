import { LoadingSpinner } from "../../shared/components/loadingSpinner";
import { useLabels } from "../hooks/useLabels";


interface Props {
  onLabelSelected : (label : string) => void;
  lablelsSelected : string[]
}

export const LabelPicker = ({ onLabelSelected, lablelsSelected} : Props) => {

const {labelsQuery} = useLabels();


  if (labelsQuery.isLoading) {
    return (
      <div className="flex justify-center items-center h-52">
        <LoadingSpinner/>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {
        labelsQuery.data?.map(it => 
          <span
            key={it.id}
            className={`px-2 py-1 rounded-full text-xs font-semibold hover:bg-slate-800 cursor-pointer animate-fadeIn
            ${lablelsSelected.includes(it.name) ? 'selected-label' : ''}`
          }
            style={{ border: `1px solid #${it.color}` }}
            onClick={() => onLabelSelected(it.name)}
          >
            {it.name}
          </span>

        )
      }
    </div>
  );
};
