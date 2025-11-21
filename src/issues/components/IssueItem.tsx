import { FiInfo, FiMessageSquare, FiCheckCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { GithubIssue, State } from '../interfaces/issue.interface';
import { useQueryClient } from '@tanstack/react-query';
import { getIssue } from '../actions/get-issue';
import { getIssueComments } from '../actions/get-issue-comments';
import { timeSince } from '../../helpers/time-since';

interface Props {
  issue: GithubIssue
}
export const IssueItem = ({ issue }: Props) => {

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  //antes de que el usuario haga click en la card, nosotros lanzamos la peticion
  const prefetchDeDatos = () => {
    queryClient.prefetchQuery({
      queryKey: ['issue', issue.number],
      queryFn: () => getIssue(issue.number),
      staleTime: 60 * 1000
    });
    queryClient.prefetchQuery({
      queryKey: ['issue', issue.number, 'comments'],
      queryFn: () => getIssueComments(issue.number),
      staleTime: 1000 * 60,
      retry: false,
    });
  }

  //como tenemos la data del issue en la primera consulta, en vez de hacer otra peticion http, directamente
  // le pasamos la data de nuestro primer objeto
  const presetData = () => {
    // primer parametro identificador de la query
    // segundo parametro, objeto donde guardar la info
    //tercer parametro opciones
    queryClient.setQueryData(['issue', issue.number], issue, {
      updatedAt : Date.now() + 1000 * 60 //esto es === stale time
    })
  }

  return (
    <div className="flex items-center px-2 py-3 mb-5 border rounded-md bg-slate-900 hover:bg-slate-800"
      // onMouseEnter={prefetchDeDatos}
      onMouseEnter={presetData}
      >

      {
        issue.state === State.Close
          ? <FiCheckCircle size={30} color="green" className="min-w-10" />
          : <FiInfo size={30} color="red" className="min-w-10" />
      }


      <div className="flex flex-col flex-grow px-2">
        <a
          onClick={() => navigate(`/issues/issue/${issue.number}`)}
          className="hover:underline"
        >
          {issue.title}
        </a>
        <span className="text-gray-500">
          #{issue.number} opened {timeSince(issue.created_at)} ago by {' '}
          <span className="font-bold">{issue.user.login}</span>
        </span>

        <div className="flex flex-wrap">
          {
            issue.labels.map((label) => (
              <span key={label.id} className="mr-2 px-2 py-1 rounded bg-gray-700 text-xs text-white">
                {label.name}
              </span>
            ))
          }
        </div>
      </div>

      <img
        src={issue.user.avatar_url}
        alt="User Avatar"
        className="w-8 h-8 rounded-full"
      />
      <div className="flex flex-col mx-2 items-center">
        <FiMessageSquare size={30} className="min-w-5" color="gray" />
        <span className="px-4 text-gray-400">{issue.comments}</span>
      </div>
    </div>
  );
};
