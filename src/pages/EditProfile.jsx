import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router";
import { FaUserEdit } from "react-icons/fa";
import Swal from "sweetalert2";

export default function EditProfile() {
    const { currentUser, updateUserProfile } = useContext(AuthContext);
    const [updating, setUpdating] = useState(false);
    const navigate = useNavigate();
    const handleUpdate = async(e) => {
        e.preventDefault();
        setUpdating(true);
        const displayName = e.target.name.value;
        const photoURL = e.target.photoUrl.value;
        try {
            await updateUserProfile(currentUser, { displayName, photoURL });
            Swal.fire({
                title: "Profile Updated!",
                text: "Your profile information has been successfully updated.",
                icon: "success",
                confirmButtonText: "OK",
                confirmButtonColor: "#3085d6",
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate("/my-profile");
                }
            });
        } catch (error) {
            Swal.fire({
                title: "Update Failed!",
                text: error.message,
                icon: "error",
            });
        } finally {
            setUpdating(false);
        }
    }
    return (
        <section className="hero py-10">
            <title>Edit Profile</title>
            <title>Edit Profile</title>
            <div className="hero-content flex-col lg:flex-row lg:*:w-1/2">
                <div className="flex justify-center items-center">
                    <FaUserEdit className="text-9xl" />
                </div>
                <div>
                    <h1 className="text-4xl font-bold border-b-2 pb-2 border-gray-300">Update Profile!</h1>
                    <p className="py-6">Due to security reason you can only update your User Name and Photo URL link, fill the form and click Update</p>
                    <h3 className="text-xl mb-3">New Information</h3>
                    <form onSubmit={handleUpdate}>
                        <div className="rounded-box border border-base-content/10 bg-base-100 p-4">
                            <div className="divide-y divide-base-content/10">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                    <p className="text-sm text-base-content/70 min-w-28">Name</p>
                                    <p className="font-medium break-all w-full">
                                        <input type="text" name="name" placeholder='Your Name' className="input w-full" required />
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                    <p className="text-sm text-base-content/70 min-w-28">Photo URL</p>
                                    <p className="font-medium break-all w-full">
                                        <input type="url" name="photoUrl" placeholder='Valid Link' className="input w-full" required />
                                    </p>
                                </div>
                            </div>
                        </div>
                        <p className="text-center mt-4">
                            <button type="submit" className="btn btn-outline btn-primary" disabled={updating}> {updating ? 'Updating' : 'Update'} Information</button>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}