import AddTourModal from "@/components/modules/Admin/TourType/AddTourModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetTourTypeQuery } from "@/redux/features/tour/tour.api";
import { Trash } from "lucide-react";

const AddTourType = () => {
    const { data } = useGetTourTypeQuery(undefined);
    console.log(data);
    return (
        <div className="w-full max-w-7xl mx-auto p-5">
            <div className="flex justify-between mb-5">
                <h3>Tour Type List</h3>
                <AddTourModal />
            </div>
            <div className="border border-muted rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Name</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {
                            data?.data?.map((item: { name: string }) => (
                                <TableRow>
                                    <TableCell className="w-full font-medium">{item?.name}</TableCell>
                                    <TableCell className="font-medium"><Button size="sm"><Trash /></Button></TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default AddTourType;