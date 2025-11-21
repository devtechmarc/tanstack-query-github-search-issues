import { useQuery } from "@tanstack/react-query"
import { getIssues } from "../actions/get-issues"
import { State } from "../interfaces/issue.interface";
import { useEffect, useState } from "react";

interface Props {
    state?: State
    labelsSelected?: string[]
}
export const UseIssues = ({ state=State.All, labelsSelected = undefined} : Props) => {

    const [page, setPage] = useState(<number>1);

    useEffect(() => {
    setPage(1)
    }, [state, labelsSelected])
    

    const issuesQuery = useQuery({
        //podemos pasar un objeto como arguamento (el 2º arg en este caso si no sabemos el orden de los args, ej puede que sean solo labels o solo issues, o labels e isues o isues y labels, y en vez de crear 4  metodos, creo 1 y paso estos params a traves de un objeto)
        queryKey: ['issues', { state, labelsSelected, page}],
        queryFn: () => getIssues(state, labelsSelected, page),
        staleTime: 1000 * 60
    });


    const nextPage = () => {
        if( issuesQuery.data?.length === 0) return;
        setPage((prev) => prev +1)
    }
    const prevPage = () => {
        if (page <= 1) return;
        setPage((prev) => prev -1)

    }

    // console.log(issuesQuery.data);

    return { 
        issuesQuery,
        //getters
        page, 

        //actions
        nextPage,
        prevPage,
    };

}