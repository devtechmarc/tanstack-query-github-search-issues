import { useQuery } from "@tanstack/react-query"
import { getIssue } from "../actions/get-issue"
import { getIssueComments } from "../actions/get-issue-comments";

export const useIssue = (issueNumber : number) => {

    const issueQuery = useQuery({
        queryKey : ['issue', issueNumber],
        queryFn : () => getIssue(issueNumber),
        staleTime : 1000 * 60,
        retry : false
    })

    // Ejemplo de como tener mas queries sin depender de otras ( cada una se lanza cuando se quiera)
    //realmente esta request se puede hacer de forma indepnediente pero abajo lo adaptamos para hacerlo dependiente
    // const issueCommentsQuery = useQuery({
    //     queryKey : ['issue', issueNumber, 'comments'],
    //     queryFn : () => getIssueComments(issueNumber),
    //     staleTime : 1000 * 60,
    //     retry : false    
    // });


    //ejemplo de una peti de que depende de otra.
    //usamos el attr enabled, para decirle cuando queremos que esta peticion se lanzce (en este vaso cuando issueQuery)
    // se haya completado. Si por ejemplo colocamos enabled como false nunca se disparará
    const issueCommentsQuery = useQuery({
        queryKey : ['issue', issueQuery.data?.number, 'comments'], // IMPORTANTE DEJAR EL DATA'?' ya que al principio no lo tenemos
        queryFn : () => getIssueComments(issueQuery.data!.number),
        staleTime : 1000 * 60,
        retry : false, 
        enabled : issueQuery.data?.number !== undefined
    });


    return  {
        issueQuery,
        issueCommentsQuery
    };

}