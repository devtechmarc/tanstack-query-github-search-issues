import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { State } from "../interfaces/issue.interface";
import { getIssues } from "../actions/get-issues";

interface Props {
    state?: State
    labelsSelected?: string[]
}
export const useIssuesInfinite = ({ state=State.All, labelsSelected = undefined} : Props) => {

    const issuesQuery = useInfiniteQuery({
        //podemos pasar un objeto como arguamento (el 2º arg en este caso si no sabemos el orden de los args, ej puede que sean solo labels o solo issues, o labels e isues o isues y labels, y en vez de crear 4  metodos, creo 1 y paso estos params a traves de un objeto)
        queryKey: ['issues', 'infinite', { state, labelsSelected}], // coloacmos el arg de 'infinite' solo para diferenciarlo de la otra query (para evitar tener duplicados, no porque sea obligatorio)
        queryFn: ({pageParam, queryKey}) =>{ 
            
            //podemos retornoar el state y labelsSelected de los paramertro del useIssuesInfinite
            //pero en el supuesto de que a futuro en otras funciones no tengamos acceso a ellos, aqui vemos como recuperarlos 
            console.log(queryKey); //para indentificar que la info que queremos está en la 3º posicion
            const [,, args] = queryKey;
            const {state, labelsSelected} = args as Props;
            
            return getIssues(state, labelsSelected, pageParam)
        },
        staleTime: 1000 * 60,
        initialPageParam : 0,
        getNextPageParam : (lastPage, pages) => lastPage.length > 0 ? pages.length + 1 : undefined  

    });

    return { 
        issuesQuery,
    };

}