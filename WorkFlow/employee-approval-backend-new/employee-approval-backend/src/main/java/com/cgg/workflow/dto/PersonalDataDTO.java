package com.cgg.workflow.dto;

import java.util.List;

/*@Data
@NoArgsConstructor
@AllArgsConstructor*/
public class PersonalDataDTO {
	private Long id;
	private String name;
	private String aadhaar;
	private String caste;
	private String dob;
	private String gender;
	private List<String> language;
	private String mobile;

	private String photo;
	private String photoBase64;
	public PersonalDataDTO() {
		super();
		// TODO Auto-generated constructor stub
	}

	public PersonalDataDTO(Long id, String name, String aadhaar, String caste, String dob, String gender,
			List<String> language, String mobile, String photo,String photoBase64) {
		super();
		this.id = id;
		this.name = name;
		this.aadhaar = aadhaar;
		this.caste = caste;
		this.dob = dob;
		this.gender = gender;
		this.language = language;
		this.mobile = mobile;
		this.photo = photo;
		this.photoBase64=photoBase64;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getAadhaar() {
		return aadhaar;
	}

	public void setAadhaar(String aadhaar) {
		this.aadhaar = aadhaar;
	}

	public String getCaste() {
		return caste;
	}

	public void setCaste(String caste) {
		this.caste = caste;
	}

	public String getDob() {
		return dob;
	}

	public void setDob(String dob) {
		this.dob = dob;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public List<String> getLanguage() {
		return language;
	}

	public void setLanguage(List<String> language) {
		this.language = language;
	}

	public String getMobile() {
		return mobile;
	}

	public void setMobile(String mobile) {
		this.mobile = mobile;
	}

	public String getPhoto() {
		return photo;
	}

	public void setPhoto(String photo) {
		this.photo = photo;
	}

	public String getPhotoBase64() {
		return photoBase64;
	}

	public void setPhotoBase64(String photoBase64) {
		this.photoBase64 = photoBase64;
	}

}
