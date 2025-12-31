package com.cgg.workflow.Mapper;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Base64;

import com.cgg.workflow.dto.AddressDataDTO;
import com.cgg.workflow.dto.BankDataDTO;
import com.cgg.workflow.dto.EmployeeUserDTO;
import com.cgg.workflow.dto.PersonalDataDTO;
import com.cgg.workflow.entity.AddressData;
import com.cgg.workflow.entity.BankData;
import com.cgg.workflow.entity.EmployeeUser;
import com.cgg.workflow.entity.PersonalData;


public class EmployeeUserMapper {

    public static EmployeeUserDTO toDTO(EmployeeUser entity) {
        if (entity == null) return null;

        EmployeeUserDTO dto = new EmployeeUserDTO();
        dto.setId(entity.getId());
        dto.setBankData(BankDataMapper.toDTO(entity.getBankData()));
        dto.setAddressData(AddressDataMapper.toDTO(entity.getAddressData()));
        dto.setPersonalData(PersonalDataMapper.toDTO(entity.getPersonalData()));
        dto.setUserId(entity.getUserId());

        
        return dto;
    }

    public static EmployeeUser toEntity(EmployeeUserDTO dto) {
        if (dto == null) return null;

       EmployeeUser entity = new EmployeeUser();
        entity.setId(dto.getId());
        entity.setBankData(BankDataMapper.toEntity(dto.getBankData()));
        entity.setAddressData(AddressDataMapper.toEntity(dto.getAddressData()));
        entity.setPersonalData(PersonalDataMapper.toEntity(dto.getPersonalData()));
        entity.setUserId(dto.getUserId());

        // status/remarks will be set in service layer (workflow), not from DTO on create
        return entity;
    }

    /**
     * Old helper you had – kept, but guarded for nulls.
     * If you don't use it anywhere, you can delete this method.
     */
    public static EmployeeUser updateEntityFromDTO(EmployeeUserDTO dto, EmployeeUser entity) {

        if (dto == null || entity == null) return entity;

        entity.setUserId(dto.getUserId());

        if (dto.getBankData() != null) {
            BankDataDTO b = dto.getBankData();
            BankData bank = entity.getBankData();
            if (bank == null) bank = new BankData();
            bank.setBankName(b.getBankName());
            bank.setAccountNumber(b.getAccountNumber());
            bank.setBranch(b.getBranch());
            bank.setIfscCode(b.getIfscCode());
            entity.setBankData(bank);
        }

        if (dto.getAddressData() != null) {
            AddressDataDTO a = dto.getAddressData();
            AddressData address = entity.getAddressData();
            if (address == null) address = new AddressData();
            address.setVillage(a.getVillage());
            address.setBlock(a.getBlock());
            address.setDistrict(a.getDistrict());
            address.setPinCode(a.getPinCode());
            entity.setAddressData(address);
        }

        if (dto.getPersonalData() != null) {
            PersonalDataDTO p = dto.getPersonalData();
            PersonalData personal = entity.getPersonalData();
            if (personal == null) personal = new PersonalData();

            personal.setName(p.getName());
            personal.setAadhaar(p.getAadhaar());
            personal.setCaste(p.getCaste());
            personal.setDob(p.getDob());
            personal.setGender(p.getGender());
            personal.setLanguage(p.getLanguage());
            personal.setMobile(p.getMobile());

            if (p.getPhotoBase64() != null) {
                try {
                    byte[] imageBytes = Base64.getDecoder().decode(p.getPhotoBase64());
                    String fileName = "user_" + (entity.getId() != null ? entity.getId() : "new")
                            + "_" + System.currentTimeMillis() + ".png";

                    Path folderPath = Paths.get("uploads/");
                    if (!Files.exists(folderPath)) {
                        Files.createDirectories(folderPath);
                    }
                    Files.write(folderPath.resolve(fileName), imageBytes);

                    personal.setPhoto(fileName);
                } catch (Exception ignored) {}
            }

            entity.setPersonalData(personal);
        }

        return entity;
    }
}
