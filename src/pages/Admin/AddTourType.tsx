import DeleteModal from "@/components/DeleteModal";
import AddTourModal from "@/components/modules/Admin/TourType/AddTourModal";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDeleteDivisionMutation } from "@/redux/features/division/division.api";
import { useGetTourTypesQuery } from "@/redux/features/tour/tour.api";
import { Trash } from "lucide-react";
import { toast } from "sonner";

const AddTourType = () => {
  const { data } = useGetTourTypesQuery(undefined);
  const [deleteTourType] = useDeleteDivisionMutation();

  const handleDeleteTourType = async (tourId: string) => {
    try {
      await deleteTourType(tourId).unwrap();
      toast.success("Tour type successfully deleted!");
    } catch (err) {
      toast.error("Failed to delete tour type");
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-5">
      <div className="flex justify-between mb-5">
        <h3 className="text-lg font-semibold">Tour Type List</h3>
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
            {data?.data?.map((item: { _id: string; name: string }) => (
              <TableRow key={item._id}>
                <TableCell className="w-full font-medium">
                  {item.name}
                </TableCell>
                <TableCell className="font-medium text-right">
                  <DeleteModal onConfirm={() => handleDeleteTourType(item._id)}>
                    <Button size="sm">
                      <Trash className="w-4 h-4" />
                    </Button>
                  </DeleteModal>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AddTourType;
