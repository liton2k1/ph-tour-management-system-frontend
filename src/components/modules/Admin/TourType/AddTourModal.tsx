import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useAddTourTypeMutation } from "@/redux/features/tour/tour.api"
import { FieldValues, useForm } from "react-hook-form"
import { toast } from "sonner"

const AddTourModal = () => {
    const [open, setOpen] = useState(false)
    const form = useForm()
    const [addTourType, { isLoading }] = useAddTourTypeMutation()

    const onSubmit = async (data: FieldValues) => {
        try {
            const res = await addTourType({ name: data?.name }).unwrap()
            if (res.success) {
                toast.success("Tour successfully created!")
                setOpen(false)
            }
        } catch (error) {
            toast.error("Failed to create tour")
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>Add Tour Type</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add Tour Type</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form id="add-tour-type" onSubmit={form.handleSubmit(onSubmit)}>
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Tour Type Name</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Add Tour Type"
                                            {...field}
                                            value={field.value || ""}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </form>
                </Form>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit" form="add-tour-type" disabled={isLoading}>
                        {isLoading ? "Submitting..." : "Submit"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default AddTourModal
