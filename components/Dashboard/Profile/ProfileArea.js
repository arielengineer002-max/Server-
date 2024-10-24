import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import Spinner from "react-bootstrap/Spinner";
import catchErrors from "../../../utils/catchErrors";
import baseUrl from "../../../utils/baseUrl";

const INITIAL_USER = {
	avatar: "",
	name: "",
	email: "",
	phoneNumber: "",
	website: "",
	address: "",
	bio: "",
	fbUrl: "",
	twtUrl: "",
	linkUrl: "",
	insUrl: "",
};

const ProfileArea = () => {
	const [updateUser, setUpdateUser] = useState(INITIAL_USER);
	const [mediaPreview, setMediaPreview] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		// Optionally fetch existing user data from an API
		// setUpdateUser(fetchedUserData);
	}, []);

	const handleChange = (e) => {
		const { name, value, files } = e.target;
		if (name === "media") {
			let fileSize = files[0].size / 1024 / 1024;
			if (fileSize > 2) {
				e.target.value = null;
				return;
			}
			setUpdateUser((prevState) => ({ ...prevState, avatar: files[0] }));
			setMediaPreview(window.URL.createObjectURL(files[0]));
		} else {
			setUpdateUser((prevState) => ({ ...prevState, [name]: value }));
		}
	};

	const handleImageUpload = async () => {
		const data = new FormData();
		data.append("file", updateUser.avatar);
		data.append("upload_preset", process.env.UPLOAD_PRESET);
		data.append("cloud_name", process.env.CLOUD_NAME);

		const response = await axios.post(process.env.CLOUDINARY_URL, data);
		const mediaUrl = response.data.url;
		return mediaUrl;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);
			setError("");
			let mediaUrl = "";
			if (updateUser.avatar) {
				const imageUrl = await handleImageUpload();
				mediaUrl = imageUrl.replace(/^http:\/\//i, "https://");
			}
			const url = `${baseUrl}/api/v1/auth/account`; // Adjust this if needed

			const {
				avatar,
				name,
				email,
				phoneNumber,
				website,
				address,
				bio,
				fbUrl,
				twtUrl,
				linkUrl,
				insUrl,
			} = updateUser;

			const payload = {
				avatar: mediaUrl ? mediaUrl : avatar,
				name,
				email,
				phoneNumber,
				website,
				address,
				bio,
				fbUrl,
				twtUrl,
				linkUrl,
				insUrl,
			};

			// Remove the Authorization header for non-authenticated requests
			await axios.put(url, payload);
			setLoading(false);
			setUpdateUser(INITIAL_USER);
			toast.success("User updated successfully");
		} catch (error) {
			catchErrors(error, setError);
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			<div className="row">
				<div className="col-lg-6 col-md-12">
					<div className="my-profile-box">
						<h3>Profile Details</h3>

						<form onSubmit={handleSubmit}>
							<div className="row">
								<div className="col-lg-12 col-md-12">
									<div className="form-group profile-box">
										{updateUser.avatar ? (
											<img
												src={
													mediaPreview
														? mediaPreview
														: updateUser.avatar
												}
												alt="image"
											/>
										) : (
											<img
												src="/images/avatar.png"
												alt="avatar"
											/>
										)}

										<div className="file-upload">
											<input
												type="file"
												name="media"
												id="file"
												className="inputfile"
												onChange={handleChange}
											/>
											<label htmlFor="file">
												<i className="bx bx-upload"></i>{" "}
												Upload Photo
											</label>
										</div>
									</div>
								</div>

								{/* User Information Fields */}
								{Object.entries(updateUser).map(([key, value]) => (
									<div className="col-lg-12 col-md-12" key={key}>
										<div className="form-group">
											<label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
											{key === "bio" ? (
												<textarea
													cols="30"
													rows="6"
													placeholder="Short description about you..."
													className="form-control"
													name={key}
													value={value || ""}
													onChange={handleChange}
												></textarea>
											) : (
												<input
													type={key === "email" ? "email" : "text"}
													className="form-control"
													name={key}
													value={value || ""}
													onChange={handleChange}
												/>
											)}
										</div>
									</div>
								))}

								<div className="col-lg-12 col-md-12">
									<div className="form-group">
										<button type="submit">
											Save Change{" "}
											{loading ? (
												<Spinner
													color="success"
													className="product-spinner"
													animation="border"
													size="sm"
												/>
											) : (
												""
											)}
										</button>
									</div>
								</div>
							</div>
						</form>
					</div>
				</div>

				<div className="col-lg-6 col-md-12">
					<div className="my-profile-box">
						<h3>Change Password</h3>

						<form>
							<div className="row">
								<div className="col-lg-12 col-md-12">
									<div className="form-group">
										<label>Current Password</label>
										<input
											type="password"
											className="form-control"
										/>
									</div>
								</div>

								<div className="col-lg-12 col-md-12">
									<div className="form-group">
										<label>New Password</label>
										<input
											type="password"
											className="form-control"
										/>
									</div>
								</div>

								<div className="col-lg-12 col-md-12">
									<div className="form-group">
										<label>Confirm New Password</label>
										<input
											type="password"
											className="form-control"
										/>
									</div>
								</div>

								<div className="col-lg-12 col-md-12">
									<div className="form-group">
										<button type="submit">
											Change Password
										</button>
									</div>
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
		</>
	);
};

export default ProfileArea;
