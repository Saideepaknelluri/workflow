package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "personal_data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
/*
 * @NoArgsConstructor
 * 
 * @AllArgsConstructor
 */
public class PersonalData {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String name;
	private String aadhaar;
	private String caste;
	private String dob;
	private String gender;

	@ElementCollection
	@CollectionTable(name = "user_languages", joinColumns = @JoinColumn(name = "personal_id"))
	@Column(name = "language")
	private List<String> language;

	private String mobile;

	private String photo;

}