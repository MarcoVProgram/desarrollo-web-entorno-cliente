import { Iuser } from "./iuser.interface";

export interface Ipageresp {
    page:        number;
    per_page:    number;
    total:       number;
    total_pages: number;
    results:     Iuser[];
}
