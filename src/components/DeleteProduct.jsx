// xóa sản phẩm
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function DeleteProduct({ product, onDelete }) {
//   const [isDeleting, setIsDeleting] = useState(false);
//   const navigate = useNavigate();

//     const handleDelete = async () => {
//         setIsDeleting(true);
//         try {
//             //api
//             await fetch(`http://localhost:3000/products/${product.id}`, {
//                 method: "DELETE",
//             });

//             //call back
//             onDelete(product.id);
//                 setIsDeleting(false);
//                 navigate("/products");
//         }
