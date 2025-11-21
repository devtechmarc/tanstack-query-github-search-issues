import { useState } from 'react';
import { LoadingSpinner } from '../../shared/components/loadingSpinner';
import { IssueList } from '../components/IssueList';
import { LabelPicker } from '../components/LabelPicker';
import { State } from '../interfaces/issue.interface';
import { useIssuesInfinite } from '../hooks/useIssuesInfinite';

export const ListViewInfiniteScroll = () => {

  const [state, setState] = useState<State>(State.All);
  const [labelsSelected, setLabelsSelected] = useState<string[]>([]);

  const onLabelSelected = (label: string) => {
    if (labelsSelected.includes(label)) {
      setLabelsSelected(labelsSelected.filter((it) => it !== label));
    } else {
      setLabelsSelected([...labelsSelected, label]);
    }
  }

  const { issuesQuery } = useIssuesInfinite({ state, labelsSelected });



  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 mt-5">
      <div className="col-span-1 sm:col-span-2">
        {
          issuesQuery.isLoading ?
            <LoadingSpinner /> : (
              <div className='flex flex-col justify-center'>
                <IssueList issues={(issuesQuery.data) ? issuesQuery.data.pages.flat() : []} onStateChange={setState} state={state} />
                {
                  issuesQuery.isFetchingNextPage
                    ?
                    <LoadingSpinner />
                    :
                    (
                      <button
                        onClick={() => issuesQuery.fetchNextPage()}
                        className='p-2 bg-blue-500 rounded-md hover:bg-blue-700 transition-all'>
                        Cargar mas...
                      </button>
                    )
                }
              </div>
            )
        }
      </div>

      <div className="col-span-1 px-2">
        <LabelPicker onLabelSelected={onLabelSelected} lablelsSelected={labelsSelected} />
      </div>
    </div>
  );
};
