import { useState } from 'react';
import { LoadingSpinner } from '../../shared/components/loadingSpinner';
import { IssueList } from '../components/IssueList';
import { LabelPicker } from '../components/LabelPicker';
import { UseIssues } from '../hooks/useIssues';
import { State } from '../interfaces/issue.interface';

export const ListView = () => {

  const [state, setState] = useState<State>(State.All);
  const [labelsSelected, setLabelsSelected] = useState<string[]>([]);

  const onLabelSelected = (label: string) => {
    if (labelsSelected.includes(label)) {
      setLabelsSelected(labelsSelected.filter((it) => it !== label));
    } else {
      setLabelsSelected([...labelsSelected, label]);
    }
  }

  const { issuesQuery, nextPage, page, prevPage } = UseIssues({ state, labelsSelected });



  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 mt-5">
      <div className="col-span-1 sm:col-span-2">
        {
          issuesQuery.isLoading ?
            <LoadingSpinner /> : (
              <>
                <IssueList issues={(issuesQuery.data) ? issuesQuery.data : []} onStateChange={setState} state={state} />
                <div className='flex justify-between items-center'>
                  <button onClick={prevPage} className='p-2 bg-blue-500 rounded-md hover:bg-blue-700 transition-all'>Anteriores</button>
                  <span>{page}</span>
                  <button onClick={nextPage} className='p-2 bg-blue-500 rounded-md hover:bg-blue-700 transition-all'>Siguientes</button>
                </div>
              </>

            )
        }

      </div>

      <div className="col-span-1 px-2">
        <LabelPicker onLabelSelected={onLabelSelected} lablelsSelected={labelsSelected} />
      </div>
    </div>
  );
};
