import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { IssueComment } from '../components/IssueComment';
import { FiSkipBack } from 'react-icons/fi';
import { useIssue } from '../hooks/useIssue';
import { LoadingSpinner } from '../../shared/components/loadingSpinner';


export const IssueView = () => {
  const navigate = useNavigate();
  const {id} = useParams();
  const {issueQuery, issueCommentsQuery} = useIssue(id ? Number(id) : 0 );

  if(issueQuery.isLoading) return (<LoadingSpinner/>);
  if(!issueQuery.data) return (<Navigate to={'/404'}/>);


  return (
    <div className="mb-5">
      <div className="mb-4">
        <button
          onClick={() => navigate(-1)}
          className="hover:underline text-blue-400 flex items-center"
        >
          <FiSkipBack />
          Regresar
        </button>
      </div>
      <IssueComment issue={issueQuery.data}/>

      {
        issueCommentsQuery.isLoading 
        ? <LoadingSpinner/>
        : 
        issueCommentsQuery.data?.map(comment => (
          <IssueComment issue={comment} key={comment.id}/>

        ))
      }
    </div>
  );
};
