package com.cgg.workflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/*@Data
@NoArgsConstructor
@AllArgsConstructor*/
public class AddressDataDTO {
    private Long id;
    private String village;
    private String block;
    private String district;
    private String pinCode;
	public AddressDataDTO() {
		super();
		// TODO Auto-generated constructor stub
	}
	public AddressDataDTO(Long id, String village, String block, String district, String pinCode) {
		super();
		this.id = id;
		this.village = village;
		this.block = block;
		this.district = district;
		this.pinCode = pinCode;
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getVillage() {
		return village;
	}
	public void setVillage(String village) {
		this.village = village;
	}
	public String getBlock() {
		return block;
	}
	public void setBlock(String block) {
		this.block = block;
	}
	public String getDistrict() {
		return district;
	}
	public void setDistrict(String district) {
		this.district = district;
	}
	public String getPinCode() {
		return pinCode;
	}
	public void setPinCode(String pinCode) {
		this.pinCode = pinCode;
	}
}
